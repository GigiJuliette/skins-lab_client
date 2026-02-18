import { useEffect, useState } from "react";
import { itemService } from "../../service/items";
import type { skin } from "../../types/skin";
import { SkinCard } from "../SkinCard/SkinCard";

export const SkinList = () => {
  const [skins, setSkins] = useState<skin[]>([]);

  useEffect(() => {
    const getItems = async () => {
      try {
        const data = await itemService.listAll();
        setSkins(data);
      } catch (err) {
        console.error(err);
      }
    };
    getItems();
  }, []);

  if (!skins.length) return <p>No skins found</p>;

  return (
    <>
      {skins.map((skin) => (
        <SkinCard data={skin} key={skin.id} />
      ))}
    </>
  );
};
