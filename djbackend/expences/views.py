
import json
from django.http import JsonResponse
from django.views.decorators.csrf import csrf_exempt
from .models import *
from django.contrib.auth.hashers import check_password, make_password
from django.db.models import Sum

from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response

@csrf_exempt
def signup(request):
    if request.method != "POST":
        return JsonResponse({"message": "Only POST method allowed"},status=405)

    try:
        data = json.loads(request.body)

        fullname = data.get("Fullname", "").strip()
        email = data.get("email", "").strip().lower()
        password = data.get("password", "")

        if not fullname or not email or not password:
            return JsonResponse({"message": "All fields are required"},status=400)

        if UserDetail.objects.filter(Email__iexact=email).exists():
            return JsonResponse({"message": "Email already exists"},status=400)

        UserDetail.objects.create(FullName=fullname,Email=email,Password=password)
        
        return JsonResponse({"message": "User registered successfully"},status=201)

    except json.JSONDecodeError:
        return JsonResponse({"message": "Invalid JSON data"},status=400)

    except Exception as error:
        print("Signup error:", repr(error))
        return JsonResponse({"message": "Signup failed. Check Django terminal."},status=500)


@csrf_exempt
def login(request):
    if request.method != "POST":
        return JsonResponse({"message": "Only POST method allowed"},status=405)
    try:
        data = json.loads(request.body)
        email = data.get("email", "").strip().lower()
        password = data.get("password", "")
        
        if not email or not password:
            return JsonResponse({"message": "Email and password are required"},status=400)


        user = UserDetail.objects.filter(Email__iexact=email).first()
        if user is None:
            return JsonResponse({"message": "Your email or password is wrong"},status=401)

        stored_password = user.Password
        password_valid = check_password(password, stored_password)
        
        if not password_valid and stored_password == password: # Temporary support for old plain-text records
            user.Password = make_password(password)
            user.save(update_fields=["Password"])
            password_valid = True

        if password_valid:
            return JsonResponse(
                {"message": "Login successful", "userId": user.id, "userName": user.FullName},status=200)

        return JsonResponse(
            {"message": "Your email or password is wrong"},status=401)

    except json.JSONDecodeError:
        return JsonResponse({"message": "Invalid JSON data"},status=400)

    except Exception as error:
        print("Login error:", repr(error))
        return JsonResponse({"message": "Internal server error"},status=500)




import json
from django.http import JsonResponse
from django.views.decorators.csrf import csrf_exempt

@csrf_exempt
def add_expenses(request):
    if request.method == 'POST':
        try:
            data = json.loads(request.body)

            user_id = data.get('UserId')
            expense_date = data.get('ExpenseDate')
            expense_item = data.get('ExpenseItem')
            expense_cost = data.get('ExpenseCost')

            if not all([user_id, expense_date, expense_item, expense_cost]):
                return JsonResponse({
                    'message': 'All fields are required'
                }, status=400)

            user = UserDetail.objects.get(id=user_id)

            Expense.objects.create(
                UserId=user,
                ExpenseDate=expense_date,
                ExpenseItem=expense_item,
                ExpenseCost=expense_cost
            )

            return JsonResponse({
                'message': 'Expense added successfully'
            }, status=201)

        except UserDetail.DoesNotExist:
            return JsonResponse({
                'message': 'User not found'
            }, status=404)

        except Exception as e:
            print("Add Expense Error:", repr(e))

            return JsonResponse({
                'message': 'Something went wrong',
                'error': str(e)
            }, status=400)

    return JsonResponse({
        'message': 'Invalid request method'
    }, status=405)
    
@csrf_exempt
def ManageExp(request, user_id):
    if request.method == 'GET':
        expenses = Expense.objects.filter(UserId=user_id)
        expense_list = list(expenses.values())
        return JsonResponse(expense_list, safe=False, status=200)
    return JsonResponse({'message': 'Method not allowed'},status=405)


@csrf_exempt
def update_expense(request, expense_id):

    if request.method == 'PUT':

        try:
            data = json.loads(request.body)

            expense = Expense.objects.get(id=expense_id)

            expense.ExpenseDate = data.get(
                'ExpenseDate', expense.ExpenseDate
            )

            expense.ExpenseItem = data.get(
                'ExpenseItem', expense.ExpenseItem
            )

            expense.ExpenseCost = data.get(
                'ExpenseCost', expense.ExpenseCost
            )

            # Save updated data
            expense.save()

            return JsonResponse({
                'message': 'Expense updated successfully'
            }, status=200)

        except Expense.DoesNotExist:

            return JsonResponse({
                'message': 'Expense not found'
            }, status=404)

        except (json.JSONDecodeError, ValueError):

            return JsonResponse({
                'message': 'Invalid JSON data'
            }, status=400)

    return JsonResponse({
        'message': 'Invalid request method'
    }, status=405)


@csrf_exempt
def delete_expense(request, expense_id):

    if request.method == 'DELETE':
        try:
            expense = Expense.objects.get(id=expense_id)
            expense.delete()

            return JsonResponse({
                'message': 'Expense deleted successfully'
            }, status=200)

        except Expense.DoesNotExist:
            return JsonResponse({
                'message': 'Expense not found'
            }, status=404)

    return JsonResponse({
        'message': 'Invalid request method'
    }, status=405)
 


@csrf_exempt
def search_expense(request, user_id):

    if request.method != 'GET':
        return JsonResponse({
            'message': 'Invalid request method'
        }, status=405)

    try:
        from_date = request.GET.get('from')
        to_date = request.GET.get('to')

        if not from_date or not to_date:
            return JsonResponse({
                'message': 'Both dates are required'
            }, status=400)

        if from_date > to_date:
            return JsonResponse({
                'message': 'From date cannot be greater than To date'
            }, status=400)

        # Filter expenses by user and date range
        expenses = Expense.objects.filter(
            UserId_id=user_id,
            ExpenseDate__range=[from_date, to_date]
        )

        # Calculate grand total
        agg = expenses.aggregate(
            total_amount=Sum('ExpenseCost')
        )

        total = agg['total_amount'] or 0

        # Convert expenses into JSON-friendly format
        expense_list = []

        for expense in expenses:
            expense_list.append({
                'id': expense.id,
                'ExpenseDate': expense.ExpenseDate.strftime('%Y-%m-%d'),
                'ExpenseItem': expense.ExpenseItem,
                'ExpenseCost': float(expense.ExpenseCost)
            })

        return JsonResponse({
            'expenses': expense_list,
            'total': float(total)
        }, status=200)

    except Exception as e:

        print("Search Expense Error:", repr(e))

        return JsonResponse({
            'message': 'Something went wrong',
            'error': str(e)
        }, status=500)
        





@csrf_exempt
def change_password(request):

    if request.method != 'POST':
        return JsonResponse({
            'message': 'Only POST method allowed'
        }, status=405)

    try:
        data = json.loads(request.body)

        user_id = data.get('userId')
        old_password = data.get('old_password')
        new_password = data.get('new_password')
        confirm_password = data.get('confirm_password')

        if not all([user_id, old_password, new_password, confirm_password]):
            return JsonResponse({
                'message': 'All fields are required'
            }, status=400)

        user = UserDetail.objects.filter(id=user_id).first()

        if user is None:
            return JsonResponse({
                'message': 'User not found'
            }, status=404)

        if not check_password(old_password, user.Password):
            return JsonResponse({
                'message': 'Old password is incorrect'
            }, status=400)

        if new_password != confirm_password:
            return JsonResponse({
                'message': 'New passwords do not match'
            }, status=400)

        if len(new_password) < 8:
            return JsonResponse({
                'message': 'Password must contain at least 8 characters'
            }, status=400)

        user.Password = make_password(new_password)
        user.save(update_fields=['Password'])

        return JsonResponse({
            'message': 'Password changed successfully'
        }, status=200)

    except json.JSONDecodeError:
        return JsonResponse({
            'message': 'Invalid JSON data'
        }, status=400)

    except Exception as e:
        print("Change Password Error:", repr(e))

        return JsonResponse({
            'message': 'Something went wrong'
        }, status=500)
