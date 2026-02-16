import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { UserList } from './components/UserList';
import { AddUser } from './components/AddUser';
import './App.css';

const queryClient = new QueryClient();

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <main className="app">
        <h1 className="app__title">Users</h1>
        <UserList />
        <section className="app__add">
          <h2 className="app__add-title">Add user</h2>
          <AddUser />
        </section>
      </main>
    </QueryClientProvider>
  );
}

export default App;
