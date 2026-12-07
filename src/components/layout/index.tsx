import Sidebar from "../sidebar";

type Props = {
  children?: React.ReactNode;
  className?: string;
};

const Layout = ({ className, children }: Readonly<Props>) => {
  return (
    <div className={`min-h-screen ${className}`}>
      <Sidebar />
      <div className="flex flex-col gap-4 p-4 ml-60 flex-1">
        {children}
      </div>
    </div>
  );
};

export default Layout;
