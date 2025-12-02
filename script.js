let votes = 0;

const button = document.getElementById('vote-btn');
button.addEventListener('click', () => {
    alert('Thank you for your vote!');
    votes += 1;
    document.getElementById('vote-count').innerText = `Total Votes: ${votes}`;
    
}); 