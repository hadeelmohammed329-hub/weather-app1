
const cityInput = document.getElementById('cityInput');
const searchBtn = document.getElementById('searchBtn');
const weatherResult = document.getElementById('weatherResult');
const historyList = document.getElementById('historyList');


document.addEventListener('DOMContentLoaded', loadRecentSearches);

// تنفيذ البحث عند الضغط على زر بحث
searchBtn.addEventListener('click', () => {
    const city = cityInput.value.trim();
    if (city !== '') {
        getWeather(city);
    }
});


cityInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        const city = cityInput.value.trim();
        if (city !== '') {
            getWeather(city);
        }
    }
});


async function getWeather(city) {
    try {
        weatherResult.innerHTML = 'جاري تحميل البيانات...';
        
        
        const response = await fetch(`https://wttr.in/${encodeURIComponent(city)}?format=j1`);
        
        if (!response.ok) {
            throw new Error('تعذر جلب البيانات أو المدينة غير موجودة');
        }

        const data = await response.json();
        displayWeather(city, data);
        saveSearch(city);
    } catch (error) {
        weatherResult.innerHTML = `<p style="color:red;">خطأ: ${error.message}</p>`;
    }
}


function displayWeather(cityName, data) {
    const current = data.current_condition;
    const tempC = current.temp_C;
    const weatherDesc = current.weatherDesc.value;
    const humidity = current.humidity;

    weatherResult.innerHTML = `
        <h2>${cityName}</h2>
        <p style="font-size: 24px; font-weight: bold; margin: 8px 0;">${tempC}° م</p>
        <p>الحالة: ${weatherDesc}</p>
        <p>الرطوبة: ${humidity}%</p>
    `;
}


function saveSearch(city) {
    let searches = JSON.parse(localStorage.getItem('recentSearches')) || [];
    
    
    searches = searches.filter(item => item.toLowerCase() !== city.toLowerCase());
    searches.unshift(city);
    
    
    if (searches.length > 5) {
        searches.pop();
    }

    localStorage.setItem('recentSearches', JSON.stringify(searches));
    loadRecentSearches();
}


function loadRecentSearches() {
    const searches = JSON.parse(localStorage.getItem('recentSearches')) || [];
    historyList.innerHTML = '';

    if (searches.length === 0) {
        historyList.innerHTML = '<li style="cursor:default; color:#888;">لا توجد عمليات بحث سابقة</li>';
        return;
    }

    searches.forEach(city => {
        const li = document.createElement('li');
        li.textContent = city;
        li.addEventListener('click', () => {
            cityInput.value = city;
            getWeather(city);
        });
        historyList.appendChild(li);
    });
}