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

export default function Exchange({ app }: { app: { userData: any, setUserData: any, session: any, supabase: any, authData: any, subPage: any, setSubPage: any, setLoaded: any } }) {
  const [card, setCard] = useState<any>([]);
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
      .contains('access', [app.authData?.passid])
    console.log(cardD)
    setCard(cardD);
    app.setLoaded(true);
    //setCoins(data?.coins)
  }

  function numberWithSpaces(x: any) {
    return x?.toString()?.replace(/\B(?=(\d{3})+(?!\d))/g, " ");
  }

  function formatNumber(num: any) {
    return num?.toString()?.padStart(4, '0');
  }
  const [notification, setNotification] = useState<any>();
  const [selectFrom, setSelectFrom] = useState<any>(0);
  const [money, setMoney] = useState<any>();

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
          <div className="flex flex-col justify-between gap-2 w-full h-full pb-2">
            <div className="flex flex-col w-full gap-4">
              <div className="flex justify-between pb-7 gap-2 w-full select-none p-4 rounded-2xl bg-dark2">
                <div className="flex flex-col w-full items-center gap-2">
                  <div className="text-dark3 font-bold text-xl truncate">Гуськоины</div>
                  <div className="w-full"><input type="number" placeholder="0.00" value={money} onChange={(e) => setMoney(e.target.value)} className="focus:ring-transparent text-5xl font-bold p-0 h-12 border-none w-full bg-dark2" /></div>
                  {(money > 0 && money < 100) &&
                    <div className="text-red-500 w-full">Слишком маленькая сумма, минимум 100 гуськоинов</div>
                  }
                  {(money > app.userData?.coins) &&
                    <div className="text-red-500 w-full">Недостаточно средств</div>
                  }
                </div>
              </div>
              {card?.length > 0 &&
                <>
                  {card[selectFrom] != null &&
                    <div className="flex justify-between pb-7 gap-2 w-full select-none p-4 rounded-2xl bg-dark2">
                      <div className="flex flex-col items-center gap-2 w-full">
                        <div className="flex justify-between w-full items-center">
                          <div className="flex flex-col justify-center">
                            {selectFrom > 0 &&
                              <div onClick={() => setSelectFrom((prev: any) => prev - 1)} className="p-4 bg-dark5 hover:bg-dark4 cursor-pointer select-none rounded-2xl"><FaArrowLeft /></div>
                            }
                          </div>
                          <div className="text-dark3 font-bold text-xl truncate">{card[selectFrom]?.name}</div>
                          <div className="flex flex-col justify-center">
                            {selectFrom < (card?.length - 1) &&
                              <div onClick={() => setSelectFrom((prev: any) => prev + 1)} className="p-4 bg-dark5 hover:bg-dark4 cursor-pointer select-none rounded-2xl"><FaArrowRight /></div>
                            }
                          </div>
                        </div>
                        {money == null ?
                          <div className="text-5xl flex items-end w-full font-bold gap-1"><div className="">0,00</div><span className="text-4xl text-dark3">грошъ</span></div>
                          :
                          <div className="text-5xl flex items-end w-full font-bold gap-1"><div>{numberWithSpaces(Math.floor(money / 1000))}<span className="text-4xl">,{(money / 1000)?.toFixed(2)?.toString().split('.')[1]}</span></div><span className="text-4xl text-dark3">грошъ</span></div>
                        }
                      </div>
                    </div>
                  }
                </>
              }
              {(money > 99) &&
                <div className="bg-green-500 hover:bg-green-600 cursor-pointer select-none p-4 rounded-2xl flex justify-center font-bold text-lg">Обменять</div>
              }
            </div>
          </div>
        </section>
      }
    </>
  )
}