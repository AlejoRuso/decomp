interface NewsItemProps {
  icon: string;
  text: string;
  link: string;
}

interface NewsListProps {
  items: NewsItemProps[];
}

/** Список новостей с иконками (максимум 6) */
export const NewsList = ({ items }: NewsListProps) => (
  <div style={{ display: 'flex', gap: '20px' }}>
    <div style={{ flex: 2 }}>
      <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
        {items.slice(0, 6).map((item, index) => (
          <li key={index} style={{ padding: '5px 0', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <span style={{ color: '#ff0000' }}>•</span>
            <a href={item.link} style={{ textDecoration: 'none', color: '#0066cc', fontSize: '14px' }}>
              {item.text}
            </a>
          </li>
        ))}
      </ul>
    </div>
    <div style={{ flex: 1, border: '1px solid #ddd', padding: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#f9f9f9' }}>
      <span style={{ color: '#666' }}>реклама</span>
    </div>
  </div>
);