import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { UserList } from './components/UserList';
import './App.css';

const queryClient = new QueryClient();

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <main className="app">
        <h1 className="app__title">Users</h1>
        <UserList />
      </main>
    </QueryClientProvider>
  );
}

export default App;
