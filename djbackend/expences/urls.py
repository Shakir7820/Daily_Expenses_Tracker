
from django.urls import path
from .views import *
from . import views

urlpatterns = [
    path('signup/', signup, name='signup'),
    path('login/', login, name='login'),
    path('add_expenses/', add_expenses, name='add_expenses'),
    path('manageExp/<int:user_id>/', ManageExp, name='manage_expense'),
    path('update_expense/<int:expense_id>/', update_expense, name="update_Expense"),
    path('delete_expense/<int:expense_id>/', delete_expense, name='delete_expense'),
    path('search_expense/<int:user_id>/',search_expense,name='search_expense'),
    path('change-password/', views.change_password, name='change_password'),
]


