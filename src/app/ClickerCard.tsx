'use client';
import CardsList from "@/app/Cards";
import TransactionsList from "@/app/Transactions";
import TransactionsCardList from "@/app/TransactionsCard";
import moment from "moment";
import { useEffect, useState } from "react";
import { FaDonate, FaExchangeAlt } from "react-icons/fa";
import { FaBoltLightning, FaAnglesUp, FaTrophy, FaArrowUp, FaCirclePlus, FaShop, FaPlus, FaMinus, FaArrowDown, FaStar, FaArrowLeft, FaCircleExclamation } from "react-icons/fa6";
import { GiGoose } from "react-icons/gi";
import { IoCloseCircle } from "react-icons/io5";

export default function ClickerCard({ app }: { app: { userData: any, setUserData: any, session: any, supabase: any, authData: any, subPage: any, setSubPage: any, setLoaded: any, selectedCard: any, setSelectedCard: any, selectedTransaction: any, setSelectedTransaction: any, setPrev: any } }) {
  const [card, setCard] = useState<any>();
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    if (!loaded) {
      update();
      setLoaded(true);
    }
  });

  async function update() {
    const { data, error } = await app.supabase
      .from('users')
      .select()
      .eq('id', app.authData?.id)
      .single()
    app.setUserData(data);
    const { data: cardD, error: cardDErr } = await app.supabase
      .from('cards')
      .select()
      .eq('id', app.selectedCard)
      .single()
    setCard(cardD);
    app.setLoaded(true);
    //setCoins(data?.coins)
  }

  function numberWithSpaces(x: any) {
    return x?.toString()?.replace(/\B(?=(\d{3})+(?!\d))/g, " ");
  }

  function getColor(text: any) {
    if (text == "blue") {
      return "linear-gradient(to bottom right, #3b82f6 50%, #2563eb 50%)"
    }
    if (text == "black") {
      return "linear-gradient(to bottom right, #000 50%, #0f172a 50%)"
    }
    if (text == "red") {
      return "linear-gradient(to bottom right, #ef4444 50%, #dc2626 50%)"
    }
    if (text == "orange") {
      return "linear-gradient(to bottom right, #f97316 50%, #ea580c 50%)"
    }
    if (text == "amber") {
      return "linear-gradient(to bottom right, #f59e0b 50%, #d97706 50%)"
    }
    if (text == "yellow") {
      return "linear-gradient(to bottom right, #eab308 50%, #ca8a04 50%)"
    }
    if (text == "lime") {
      return "linear-gradient(to bottom right, #84cc16 50%, #65a30d 50%)"
    }
    if (text == "green") {
      return "linear-gradient(to bottom right, #22c55e 50%, #16a34a 50%)"
    }
    if (text == "emerald") {
      return "linear-gradient(to bottom right, #10b981 50%, #059669 50%)"
    }
    if (text == "teal") {
      return "linear-gradient(to bottom right, #14b8a6 50%, #0d9488 50%)"
    }
    if (text == "cyan") {
      return "linear-gradient(to bottom right, #06b6d4 50%, #0891b2 50%)"
    }
    if (text == "sky") {
      return "linear-gradient(to bottom right, #0ea5e9 50%, #0284c7 50%)"
    }
    if (text == "indigo") {
      return "linear-gradient(to bottom right, #6366f1 50%, #4f46e5 50%)"
    }
    if (text == "violet") {
      return "linear-gradient(to bottom right, #8b5cf6 50%, #7c3aed 50%)"
    }
    if (text == "purple") {
      return "linear-gradient(to bottom right, #a855f7 50%, #9333ea 50%)"
    }
    if (text == "fuchsia") {
      return "linear-gradient(to bottom right, #d946ef 50%, #c026d3 50%)"
    }
    if (text == "pink") {
      return "linear-gradient(to bottom right, #ec4899 50%, #db2777 50%)"
    }
    if (text == "rose") {
      return "linear-gradient(to bottom right, #f43f5e 50%, #e11d48 50%)"
    }
  }

  function formatNumber(num: any) {
    return num?.toString()?.padStart(4, '0');
  }

  return (
    <>
      {loaded &&
        <section className='px-4 mt-4 flex flex-col gap-4 h-full'>
          <div className="flex justify-between items-center p-2 rounded-md select-none">
            <div className="flex gap-2 items-center h-full">
              <div onClick={() => {
                app.setSubPage(0);
              }} className="bg-dark5 hover:bg-dark4 cursor-pointer flex justify-center items-center p-4 rounded-2xl"><FaArrowLeft /></div>
              {card != null &&
                <>
                  <div className="h-full w-16 rounded-md relative" style={{ background: getColor(card?.color) }}>
                    {card?.type == 0 &&
                      <div className="absolute bottom-0 right-0 m-1">
                        <div className="rounded-full w-2 h-2 bg-yellow-500"></div>
                      </div>
                    }
                  </div>
                  <div className="flex flex-col">
                    <div className="text-lg font-semibold">{card.name}</div>
                    <div>{formatNumber(card?.number)}</div>
                  </div>
                </>
              }
            </div>
          </div>
          {card?.number == 1 &&
            <div className="flex items-center gap-2 bg-red-500 rounded-2xl p-4">
              <div><FaCircleExclamation size={28} /></div>
              <div className="font-bold">Это правительственная карта, не используйте ее для личных целей</div>
            </div>
          }
          <div className="flex items-center pb-8 flex-col gap-2 w-full select-none">
            <div className="text-dark3 font-bold text-xl">Баланс</div>
            {card?.money == null ?
              <div className="text-5xl flex items-end font-bold gap-1"><div className="w-10 h-full bg-dark4 animate-pulse rounded-2xl"></div><span className="text-4xl text-dark3">грошъ</span></div>
              :
              <div className="text-5xl flex items-end font-bold gap-1"><div>{numberWithSpaces(Math.floor(card?.money))}<span className="text-4xl">,{card?.money?.toFixed(2)?.toString().split('.')[1]}</span></div><span className="text-4xl text-dark3">грошъ</span></div>
            }
          </div>
          <div className={"grid grid-cols-2 w-full gap-2 select-none"}>
            <div onClick={() => {
              app.setSelectedCard(card?.id);
              app.setSubPage(2);
            }} className="p-2 rounded-xl bg-dark5 hover:bg-dark4 cursor-pointer flex flex-col justify-center w-full">
              <div className="flex justify-center"><FaArrowUp size={24} /></div>
              <div className="text-center md:text-lg">Отправить</div>
            </div>
            <div onClick={() => {
              app.setSubPage(6);
            }} className="p-2 rounded-xl bg-dark5 hover:bg-dark4 cursor-pointer flex flex-col justify-center w-full">
              <div className="flex justify-center"><FaPlus size={24} /></div>
              <div className="text-center md:text-lg">Пополнить</div>
            </div>
          </div>
          <TransactionsCardList app={{ supabase: app.supabase, userData: app.userData, setUserData: app.setUserData, authData: app.authData, selectedCard: app.selectedCard, selectedTransaction: app.selectedTransaction, setSelectedTransaction: app.setSelectedTransaction, setSubPage: app.setSubPage, setPrev: app.setPrev }} />
        </section>
      }
    </>
  )
}