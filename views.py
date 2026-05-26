from django.shortcuts import render, redirect

from django.contrib import messages

from .models import Contact, Project


def home(request):

    # Get Projects From Database

    projects = Project.objects.all()

    if request.method == "POST":

        name = request.POST.get('name')

        email = request.POST.get('email')

        subject = request.POST.get('subject')

        message = request.POST.get('message')

        # Save Contact Message

        Contact.objects.create(

            name=name,

            email=email,

            subject=subject,

            message=message

        )

        # Success Message

        messages.success(
            request,
            "Message sent successfully!"
        )

        return redirect('/#contact')

    return render(request, 'index.html', {
        'projects': projects
    })