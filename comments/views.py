from django.shortcuts import render
from django.http import JsonResponse
from django.contrib.auth.models import User


def comment_editor(request):
    return render(request, "comments/editor.html")


def search_users(request):
    query = request.GET.get("q", "")

    if len(query) < 2:
        return JsonResponse([], safe=False)

    users = User.objects.filter(
    username__icontains=query,
    is_active=True
)[:5]

    data = []

    for user in users:
        data.append({
            "id": user.id,
            "username": user.username
        })

    return JsonResponse(data, safe=False)