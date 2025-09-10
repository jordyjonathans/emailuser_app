import "reflect-metadata";
import { queryClient } from "@core/network/apiClient";
import RootRoute from "@presentation/navigation/rootRoute";
import { persistor, store } from "@redux/store";
import { QueryClientProvider } from "@tanstack/react-query";
import { Provider } from "react-redux";
import { PersistGate } from "redux-persist/integration/react";

function App() {
  return (
    <Provider store={store}>
      <PersistGate persistor={persistor}>
        <QueryClientProvider client={queryClient}>
          <RootRoute />
        </QueryClientProvider>
      </PersistGate>
    </Provider>
  );
}

export default App;
