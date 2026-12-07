type Props = {
  size?: number;
  count?: number;
};

const Circle = ({ size = 80, count = 0 }: Props) => {
  if (!count || count <= 0) return null;

  return (
    <div
      style={{
        height: count * size,
        width: count * size,
      }}
      className="rounded-full p-10 border transition-all duration-300"
    >
        <Circle count={count-1} />
    </div>
  );
};

export default Circle;
