import type { skin } from "../../types/skin";
import "./skinCard.css";

type Props = {
  data: skin;
};

export const SkinCard = ({ data }: Props) => {
  return (
    <article className="skin_card">
      <img src={data.image} alt={data.name} />
      <div className="skin_card__overlay">
        <p>
          {data.weapon_name} | {data.name}{" "}
        </p>
      </div>
    </article>
  );
};
