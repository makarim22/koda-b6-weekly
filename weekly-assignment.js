const url = "https://raw.githubusercontent.com/makarim22/koda-b6-weekly/refs/heads/main/menu.txt";

const readline = require('readline');

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

const fetchMenu = async () => {
    try {
        const response = await fetch(url);
        if (!response.ok) {
            throw new Error(`HTTP error! Status: ${response.status}`);
        }
        return await response.json();
    } catch (error) {
        console.error('Error fetching menu:', error);
    }
};

fetchMenu().then(menu => {
    console.log(menu);
});