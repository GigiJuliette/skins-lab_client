import "./createLoadout.css";
import { useState } from "react";
import { itemService } from "../../service/items";
import { SkinCard } from "../SkinCard/SkinCard";
import type { skin } from "../../types/skin";

export const CreateLoadout = () => {
  const [popup, setPopup] = useState<boolean>(false);
  const [items, setItems] = useState<skin[] | null>(null);
  const handleClick = async (weapon_category: string) => {
    try {
      const res = await itemService.listByCategory(weapon_category);
      setItems(res);
      setPopup(true);
    } catch (err) {
      console.error(err);
    }
  };
  return (
    <>
      <div>
        {items == null || items.length === 0 ? (
          <p>No items found</p>
        ) : (
          items.map((skin) => <SkinCard data={skin} key={skin.id} />)
        )}
      </div>
      <div className="createLoadout_grid">
        <button
          type="button"
          onClick={() => {
            handleClick("pistol");
          }}
        >
          Pistol
        </button>
        <button
          type="button"
          onClick={() => {
            handleClick("rifle");
          }}
        >
          rifle
        </button>
      </div>
    </>
  );
};
