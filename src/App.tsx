import { Header } from './components/Header';
import { NewsList } from './components/NewsList';
import { ExchangeRates } from './components/ExchangeRates';
import { Navigation } from './components/Navigation';
import { SearchBar } from './components/SearchBar';
import { WeatherWidget } from './components/WeatherWidget';
import { VisitedWidget } from './components/VisitedWidget';
import { MapWidget } from './components/MapWidget';
import { TVProgram } from './components/TVProgram';
import { BroadcastWidget } from './components/BroadcastWidget';
import { WidgetsGrid } from './components/WidgetsGrid';

const newsItems = [
  { icon: '•', text: 'Путин упростил получение автомобильных номеров', link: '#' },
  { icon: '•', text: 'В команде Зеленского раскрыли план реформ на Украине', link: '#' },
  { icon: '•', text: 'Турпомощь прокомментировала гибель десятков россиян в Анталье', link: '#' },
  { icon: '•', text: 'Суд закрыл дело Демпартии США против России', link: '#' },
  { icon: '•', text: 'На Украине призвали создать ракеты для удара по Москве', link: '#' },
];

/** Главный компонент приложения, собирающий все блоки */
function App() {
  return (
    <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '10px' }}>
      {/* Верхний блок с заголовками СМИ и датой */}
      <Header />
      
      {/* Список новостей и реклама */}
      <NewsList items={newsItems} />
      
      {/* Блок с курсами валют */}
      <ExchangeRates />
      
      {/* Навигационная панель */}
      <Navigation />
      
      {/* Поисковая строка */}
      <SearchBar />
      
      {/* Рекламный блок под поиском */}
      <div style={{ border: '1px solid #ddd', padding: '40px', margin: '10px 0', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#f9f9f9' }}>
        <span style={{ color: '#666' }}>реклама</span>
      </div>
      
      {/* Сетка виджетов */}
      <WidgetsGrid>
        <WeatherWidget />
        <VisitedWidget />
        <MapWidget />
        <TVProgram />
        <BroadcastWidget />
      </WidgetsGrid>
    </div>
  );
}

export default App;