import { Header } from "./Header";


export const Layout = ({ children }) => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-16 pb-20 md:pt-24 md:pb-8">{children}</main>
    </div>
  );
};
