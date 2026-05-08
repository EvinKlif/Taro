// src/utils/analytics.js

// Указываем полный адрес вашего FastAPI сервера
const API_URL = 'http://127.0.0.1:8000/api/track'; 

export const getAnonId = () => {
  let id = localStorage.getItem('anon_id');
  if (!id) {
    id = crypto.randomUUID();
    localStorage.setItem('anon_id', id);
  }
  return id;
};

export const trackEvent = (eventName: string) => {
  const anonId = getAnonId();
  
  const data = {
    anon_id: anonId,
    event_name: eventName
  };

  // sendBeacon НЕ РАБОТАЕТ с полными URL (http://...) из-за ограничений безопасности браузера.
  // Поэтому для локальной разработки с полным URL лучше использовать fetch.
  
  fetch(API_URL, {
    method: 'POST',
    body: JSON.stringify(data),
    keepalive: true, // Позволяет запросу уйти даже при закрытии вкладки
    headers: { 
      'Content-Type': 'application/json' 
    },
    mode: 'cors' // Важно для кросс-доменных запросов
  }).catch(err => console.error('Analytics error:', err));
};