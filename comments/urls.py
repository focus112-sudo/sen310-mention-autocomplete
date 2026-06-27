from django.urls import path
from . import views

urlpatterns = [
    path("", views.comment_editor, name="comment_editor"),
    path("api/users/search/", views.search_users, name="search_users"),
]