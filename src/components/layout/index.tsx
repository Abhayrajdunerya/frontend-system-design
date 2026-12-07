type Props = {
  children?: React.ReactNode;
  className?: string;
};

const Layout = ({ className, ...props }: Readonly<Props>) => {
  return (
    <div
      {...props}
      className={`p-4 min-h-screen flex flex-col gap-4 justify-center items-center ${className}`}
    />
  );
};

export default Layout;
