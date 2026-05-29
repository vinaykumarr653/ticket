import { useState } from 'react';
import { Layout } from './components/Layout';
import { Dashboard } from './components/Dashboard';
import { CreateTicket } from './components/CreateTicket';
import { Analytics } from './components/Analytics';
import { Settings } from './components/Settings';
import { Page } from './types';

function App() {
  const [currentPage, setCurrentPage] = useState<Page>('dashboard');
  const [refreshKey, setRefreshKey] = useState(0);

  function handleNavigate(page: Page) {
    setCurrentPage(page);
  }

  function handleTicketCreated() {
    setRefreshKey((prev) => prev + 1);
  }

  return (
    <Layout currentPage={currentPage} onNavigate={handleNavigate}>
      {currentPage === 'dashboard' && <Dashboard key={refreshKey} onTicketUpdate={handleTicketCreated} />}
      {currentPage === 'create' && <CreateTicket onTicketCreated={handleTicketCreated} />}
      {currentPage === 'analytics' && <Analytics />}
      {currentPage === 'settings' && <Settings />}
    </Layout>
  );
}

export default App;
