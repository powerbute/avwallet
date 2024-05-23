'use client';

import { useEffect, useState } from "react";
import { FaStar } from "react-icons/fa6";
import { GiGoose } from "react-icons/gi";

export default function CardsList({ app }: { app: { supabase: any, userData: any, setUserData: any, authData: any, selectedCard: any, setSelectedCard: any, subPage: any, setSubPage: any, myMoney: any, setMyMoney: any } }) {
  const [loaded, setLoaded] = useState(false);
  const [cardsData, setCardsData] = useState<any>();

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

  useEffect(() => {
    if (!loaded) {
      getCards();
      setLoaded(true);
    }
  })

  /*app.supabase
    .channel('room1')
    .on('postgres_changes', { event: '*', schema: 'public', table: 'cards' }, (payload: any) => {
      getCards();
    })
    .subscribe()*/

  async function getCards() {
    const { data, error } = await app.supabase
      .from('cards')
      .select()
      .contains('access', [app.authData.passid])
      .order('id', { ascending: true })
    setCardsData(data);
    /*let cardsArr = 0;
    const { data: cardF, error: cardFErr } = await app.supabase
      .from('cards')
      .select()
      .contains('access', [app.userData?.passid])
    if (cardF != null) {
      for (let b = 0; b < cardF?.length; b++) {
        cardsArr += cardF[b]?.money;
      }
    }
    cardsArr += (Math.floor((app.userData?.coins / 1000)));
    app.setMyMoney(cardsArr);*/
  }

  function numberWithSpaces(x: any) {
    return x?.toString()?.replace(/\B(?=(\d{3})+(?!\d))/g, " ");
  }

  if (!loaded) return (
    <div className="h-full w-full flex flex-col gap-2">
      <div className="p-4 rounded-2xl w-full h-16 bg-dark4 animate-pulse"></div>
      <div className="p-4 rounded-2xl w-full h-16 bg-dark4 animate-pulse"></div>
      <div className="p-4 rounded-2xl w-full h-16 bg-dark4 animate-pulse"></div>
      <div className="p-4 rounded-2xl w-full h-16 bg-dark4 animate-pulse"></div>
    </div>
  )

  if (loaded) return (
    <div className="flex flex-col gap-2">
      {cardsData?.map((card: any) =>
        <div onClick={() => {
          app.setSelectedCard(card?.id);
          app.setSubPage(1);
        }} key={"card-" + card?.id} className="flex justify-between items-center p-2 rounded-md hover:bg-dark4 cursor-pointer select-none">
          <div className="flex gap-2 items-center h-full">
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
          </div>
          <div className="text-lg">{numberWithSpaces(card?.money?.toFixed(2))}</div>
        </div>
      )}
      <div className="flex justify-between items-center p-2 rounded-md select-none">
        <div className="flex gap-2 items-center h-full">
          <div className="h-full w-16 rounded-md bg-blue-500 relative">
            <div className="absolute w-full h-full flex justify-center items-center">
              <div className=""><GiGoose size={32} /></div>
            </div>
          </div>
          <div className="flex flex-col">
            <div className="text-lg font-semibold">Гуськоин</div>
            <div>монета</div>
          </div>
        </div>
        <div className="text-lg">{numberWithSpaces(app.userData?.coins)}</div>
      </div>
    </div>
  )

  return (<></>)
}