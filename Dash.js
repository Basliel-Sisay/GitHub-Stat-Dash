const input = document.querySelector('#repoInput');
const fetcher = document.querySelector("#fetch");
const chart = document.querySelector("#repoChart");
const commits = document.querySelector("#commitsChart");
const contributors = document.querySelector("#contributorsList");
const statusBar = document.querySelector("#status");

fetcher.addEventListener('click', function(){
    const path = input.value.trim();
    if(path){
        getRepo();
    }
    else {
        statusBar.textContent = "Please Enter a Valid Repository";
    }
});

async function getRepo(){
    const repoPath = input.value.trim();
    const baseUrl = "https://api.github.com/repos/Basliel-Sisay/" + repoPath;
    statusBar.textContent = "Searching GitHub Repository...";
    try {
        const repoResp = await fetch(baseUrl);
        if(!repoResp.ok){
            throw new Error("Repository is not found, enter a valid repository");
        } 
        const repoData = await repoResp.json();
        const repoChart = chart.getContext('2d');
        if(window.myRepoChart) window.myRepoChart.destroy();
        window.myRepoChart = new Chart(repoChart, {
            type: 'bar',
            data: {
                labels: ['Stars', 'Forks', 'Watchers'],
                datasets: [{
                    label: repoPath,
                    data: [repoData.stargazers_count, repoData.forks_count, repoData.watchers_count],
                    backgroundColor: ['rgb(35,134,54)', 'rgb(36,162,235)', 'rgb(255,99,132)']
                }]
            },
            options:{
                responsive: false,  
                maintainAspectRatio: false
            }
        });
        const commitsResp = await fetch(baseUrl + "/commits");
        if(!commitsResp.ok){
            throw new Error("Commits not found, please make sure you entered a valid repo");
        } 
        const commitsData = await commitsResp.json();
        statusBar.textContent = "Found " + commitsData.length + " recent commits";
        const dates = commitsData.map(item => item.commit.author.date.split('T')[0]);
        const counts = {};
        dates.forEach(date => {
            counts[date] = (counts[date] || 0) + 1;
        });
        const labels = Object.keys(counts).reverse();
        const chartData = Object.values(counts).reverse();
        const commitsChart = commits.getContext('2d');
        if(window.myCommitsChart) window.myCommitsChart.destroy();
        window.myCommitsChart = new Chart(commitsChart, {
            type: 'line',
            data: {
                labels: labels,
                datasets: [{
                    label: 'Commits per Day',
                    data: chartData,
                    borderColor: 'rgb(35, 134, 54)',
                    backgroundColor: 'rgba(35, 134, 54, 0.2)',
                    fill: true,
                    tension: 0.3
                }]
            },
            options: { scales: { y: { beginAtZero: true } } }
        });
        const contResp = await fetch(baseUrl + "/contributors");
        if (!contResp.ok) {
            console.error("Error fetching contributors");
        } else {
            const contData = await contResp.json();
            contributors.innerHTML = "";
            contData.forEach(user => {
                const list = document.createElement("li");
                list.textContent = user.login + " (" + user.contributions + " commits)";
                contributors.appendChild(list);
            });
        }
    } catch (error) {
        console.error(error);
        statusBar.textContent = "Error fetching repository data";
    }
}
input.addEventListener('keydown', function(e){
    if(e.key === 'Enter'){
        if(input.value.trim()){
            getRepo();
        }
        else{
            statusBar.textContent = "...";
        }
    }
})