// TODO: Feature 13 (C-Order), 14 (R-Order), 15 (UD-Order) — Partner
// Data dummy: import { orders } from '../../data/mockData'
// C=Customer saja, R=per role, UD=Admin saja
import TodoPage from '../../components/shared/TodoPage';
export default function OrderPage() {
  return <TodoPage featureNumber="13, 14, 15" featureName="Daftar Order" notes="C=Customer, R=semua (filter per role), UD=Admin saja. Data: orders dari mockData.js" />;
}
