'use client';
import CardsList from "@/app/Cards";
import TransactionsList from "@/app/Transactions";
import TransactionsCardList from "@/app/TransactionsCard";
import NextImage from "@/components/NextImage";
import moment from "moment";
import { useEffect, useState } from "react";
import { FaDonate, FaExchangeAlt } from "react-icons/fa";
import { FaBoltLightning, FaAnglesUp, FaTrophy, FaArrowUp, FaCirclePlus, FaShop, FaPlus, FaMinus, FaArrowDown, FaStar, FaArrowLeft, FaCircleExclamation, FaArrowRight } from "react-icons/fa6";
import { GiGoose } from "react-icons/gi";
import { IoCloseCircle } from "react-icons/io5";

export default function Deposit({ app }: { app: { userData: any, setUserData: any, session: any, supabase: any, authData: any, subPage: any, setSubPage: any, setLoaded: any } }) {
  const [card, setCard] = useState<any>([]);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    if (!loaded) {
      setLoaded(true);
    }
  });

  return (
    <>
      {loaded &&
        <section className='px-4 mt-4 flex flex-col gap-4 h-full'>
          <div className="flex justify-between items-center p-2 rounded-md select-none">
            <div className="flex gap-2 items-center h-full">
              <div onClick={() => {
                app.setSubPage(0);
              }} className="bg-dark5 hover:bg-dark4 cursor-pointer flex justify-center items-center p-4 rounded-2xl"><FaArrowLeft /></div>
            </div>
          </div>
          <div className="flex flex-col gap-4">
            <div className="p-4 flex flex-col gap-2 items-center rounded-2xl bg-dark2 select-none">
              <div className="text-lg font-bold">Банк в Лигорщине</div>
              <div className="flex text-3xl font-bold items-center gap-4">
                <div className="flex items-center gap-1">
                  <div>X:</div><div className="font-medium">100</div>
                </div>
                <div className="flex items-center gap-1">
                  <div>Y:</div><div className="font-medium">100</div>
                </div>
                <div className="flex items-center gap-1">
                  <div>Z:</div><div className="font-medium">100</div>
                </div>
              </div>
            </div>
            <div className="p-4 flex flex-col gap-2 items-center rounded-2xl bg-dark2 select-none">
              <div className="text-lg font-bold">Банк в Хаустонии</div>
              <div className="flex text-3xl font-bold items-center gap-4">
                <div className="flex items-center gap-1">
                  <div>X:</div><div className="font-medium">500</div>
                </div>
                <div className="flex items-center gap-1">
                  <div>Y:</div><div className="font-medium">100</div>
                </div>
                <div className="flex items-center gap-1">
                  <div>Z:</div><div className="font-medium">500</div>
                </div>
              </div>
            </div>
          </div>
        </section >
      }
    </>
  )
}