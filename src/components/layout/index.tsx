type Props = {
    children?: React.ReactNode;
    className?: string;
}

const Layout = ({className, ...props}: Readonly<Props>) => {
  return (
    <div {...props} className={`p-4 min-h-screen ${className}`} />
  )
}

export default Layout