import { useNavigate } from "react-router-dom";

type Props = {
  title: string;
  route: string;
};

function Card({ title, route }: Props) {
  const navigate = useNavigate();

  return (
    <div
      onClick={() => navigate(route)}
      className="cursor-pointer bg-white rounded-xl shadow-lg hover:shadow-2xl transition p-8 hover:scale-105"
    >
      <h1 className="text-2xl font-bold text-center">{title}</h1>
    </div>
  );
}

export default Card;