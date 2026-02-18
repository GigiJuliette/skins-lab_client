/** biome-ignore-all lint/correctness/useExhaustiveDependencies: <i dont need to specify my useEffect dependancy on items or queryValue> */

import { useEffect, useRef, useState } from "react";
import { itemService } from "../../service/items";
import type { skin } from "../../types/skin";
import { SkinCard } from "../SkinCard/SkinCard";
import "./searchPopup.css";

type PopupProps = {
  queryValue: string;
  setPopupIsOpen: React.Dispatch<React.SetStateAction<boolean>>;
};

export const SearchPopup = ({ queryValue, setPopupIsOpen }: PopupProps) => {
  const [items, setItems] = useState<skin[]>([]);
  const [status, setStatus] = useState<string>("");
  const popupRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await itemService.listByCategory(queryValue);
        setItems(res);
        setStatus(`${res.length} items found.`);
      } catch (err) {
        console.error(err);
      }
    };
    fetchData();

    function handleClickOutside(event: MouseEvent) {
      if (
        popupRef.current &&
        !popupRef.current.contains(event.target as Node)
      ) {
        setPopupIsOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  if (!items) {
    return (
      <div className="searchPopup" ref={popupRef}>
        <p>{status}</p>
      </div>
    );
  }
  return (
    <div className="searchPopup__overlay">
      <div className="searchPopup" ref={popupRef}>
        <div>
          <span>{status}</span>
        </div>
        <div className="searchPopup__items">
          {items.map((skin) => (
            <SkinCard data={skin} key={skin.id} />
          ))}
        </div>
      </div>
    </div>
  );
};
