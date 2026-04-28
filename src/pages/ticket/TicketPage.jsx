// TODO: Feature 18 (C-Tiket), 19 (R-Tiket), 20 (UD-Tiket) — Partner
// Data dummy: import { tickets, orders, ticketCategories, seats } from '../../data/mockData'
import TodoPage from '../../components/shared/TodoPage';
export default function TicketPage() {
  return <TodoPage featureNumber="18, 19, 20" featureName="Manajemen Tiket" notes="C+UD=Admin/Organizer, R=per role. Customer di /my-tickets. Data: tickets dari mockData.js" />;
}
