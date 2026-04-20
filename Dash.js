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
    const url = "https://api.github.com/repos/Basliel-Sisay/" + input.value.trim() + "/commits";
    statusBar.textContent = "Searching GitHub Repository...";
        const response = await fetch(url);
        if(!response.ok){
            throw new Error("Repository is not found");
        }
        const data = await response.json();
        console.log(data);
        statusBar.textContent = "Found " + data.length + " recent commits";
        const dates = data.map(item => item.commit.author.date.split('T')[0]);
        const counts = {};
        dates.forEach(date => {
            counts[date] = (counts[date] || 0) + 1;
        });
        const labels = Object.keys(counts).reverse();
        const chartData = Object.values(counts).reverse();
        const commitsCharts = commits.getContext('2d');
 if(window.myCommitsChart){
            window.myCommitsChart.destroy();
        }
        window.myCommitsChart = new Chart(commitsCharts, {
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
            options: {
                scales: {
                    y: { beginAtZero: true }
                }
            }
        });
}

