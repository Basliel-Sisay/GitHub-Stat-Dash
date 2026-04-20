# GitHub Stat Dash 

A real time repository analytics dashboard that fetches and visualizes commit frequency and contributor data directly from the GitHub REST API

##  Project Overview
This dashboard allows users to enter any public GitHub repository path and instantly visualize the last 30 commits as a dynamic line chart. It bridges the gap between raw JSON data and visual insights, providing a clean GitHub aesthetic inspired interface for repository health checks

## Tech Stack
* **Frontend:** Vanilla JavaScript, HTML5 and CSS3
* **Data Visualization:** [Chart.js](https://www.chartjs.org/)
* **API:** GitHub REST API
* **Styling:** Custom CSS with Flexbox for responsive card layouts

## 📁 File Structure
```text
GitHub-Stat-Dash/
├── index.html    # Skeleton and Chart.js integration
├── style.css     # GitHub Dark Mode aesthetic and responsive grid
├── Dash.js       # API fetch logic, data processing and Chart initialization
├── LICENSE       # MIT LICENSE
└── README.md     # Project documentation
```

## Installation and Usage

#### 1. Clone the repository:
<pre>
  https://github.com/Basliel-Sisay/GitHub-Stat-Dash.git
</pre>

#### 2.Open the project:

Simply open index.html in any modern web browser

#### 3.How to use:

- Enter a repository path in the format: repository name

- Click Fetch Repo Data

- View the commit trend line and the list of recent contributors

## Output

![](https://i.ibb.co/5gvYLXZ1/Screenshot-2026-04-20-165736.png) 

![](https://i.ibb.co/HfKSDs25/Screenshot-2026-04-20-165709.png)

## Key Features

- <ins>Asynchronous Data Fetching</ins>: Uses async/await to pull real-time data without reloading the page

- <ins>Dynamic Charting</ins>: Automatically groups individual commit timestamps into daily totals for the X-axis

- <ins>Chart Lifecycle Management</ins>: Implements myChart.destroy() to ensure clean transitions between different repository searches

 ## License
 
This project is licensed under the MIT License - see the LICENSE file for details

## Author

[Basliel Sisay G/mariyam](mailto:jackboy2098@gmail.com) ;  Software Engineering student at CTBE, Day 8 of the 30 Day Full Stack Challenge
