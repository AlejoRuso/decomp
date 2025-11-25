/** Блок с курсами валют, равномерно распределенный по ширине */
export const ExchangeRates = () => (
  <div style={{ 
    display: 'flex', 
    justifyContent: 'space-between', 
    padding: '10px 0', 
    borderBottom: '1px solid #eee', 
    fontSize: '14px',
    width: '100%'
  }}>
    <span><strong>USD MOEX</strong> 63,52 <span style={{ color: 'green' }}>+0,09</span></span>
    <span><strong>EUR MOEX</strong> 70,86 <span style={{ color: 'green' }}>+0,14</span></span>
    <span><strong>НЕФТЬ</strong> 64,90 <span style={{ color: 'green' }}>+1,63%</span></span>
    <span>&nbsp;</span>
    <span>&nbsp;</span>
  </div>
);