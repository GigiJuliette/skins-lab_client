import { SearchPopup } from "../../components/searchPopup/SearchPopup";
import "./loadoutEditPage.css";
import { useState } from "react";

export const LoadoutEditPage = () => {
  const [queryValue, setQueryValue] = useState<string>("rifle");
  const [popupIsOpen, setPopupIsOpen] = useState<boolean>(false);

  // if (popupIsOpen) {
  //   return (
  return (
    <SearchPopup queryValue={queryValue} setPopupIsOpen={setPopupIsOpen} />
  );
  //   );
  // }
};
