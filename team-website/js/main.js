// This file contains JavaScript code to handle navigation and dynamic content loading for the team website.

document.addEventListener('DOMContentLoaded', function() {
    const teamLinks = document.querySelectorAll('.team-member-link');
    const projectLinks = document.querySelectorAll('.project-link');

    teamLinks.forEach(link => {
        link.addEventListener('click', function(event) {
            event.preventDefault();
            const memberId = this.getAttribute('data-member-id');
            loadTeamMemberDetails(memberId);
        });
    });

    projectLinks.forEach(link => {
        link.addEventListener('click', function(event) {
            event.preventDefault();
            const projectId = this.getAttribute('data-project-id');
            loadProjectDetails(projectId);
        });
    });

    function loadTeamMemberDetails(memberId) {
        // Logic to load and display team member details dynamically
        console.log(`Loading details for team member: ${memberId}`);
        // Implement the actual loading logic here
    }

    function loadProjectDetails(projectId) {
        // Logic to load and display project details dynamically
        console.log(`Loading details for project: ${projectId}`);
        // Implement the actual loading logic here
    }
});