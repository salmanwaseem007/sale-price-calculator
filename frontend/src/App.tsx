import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { PriceCalculator } from './components/PriceCalculator';
import './index.css';

const queryClient = new QueryClient();

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <div className="min-h-screen bg-gradient-to-br from-background via-muted/20 to-accent/10">
        <main className="container mx-auto px-4 py-8">
          <div className="flex justify-center">
            <PriceCalculator />
          </div>
        </main>
      </div>
    </QueryClientProvider>
  );
}

export default App;
