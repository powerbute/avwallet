'use client';
import CardsList from "@/app/Cards";
import TransactionsList from "@/app/Transactions";
import TransactionsCardList from "@/app/TransactionsCard";
import NextImage from "@/components/NextImage";
import moment from "moment";
import { useEffect, useState } from "react";
import { AiOutlineLoading } from "react-icons/ai";
import { FaDonate, FaExchangeAlt } from "react-icons/fa";
import { FaBoltLightning, FaAnglesUp, FaTrophy, FaArrowUp, FaCirclePlus, FaShop, FaPlus, FaMinus, FaArrowDown, FaStar, FaArrowLeft, FaCircleExclamation, FaArrowRight } from "react-icons/fa6";
import { GiGoose } from "react-icons/gi";
import { IoCloseCircle } from "react-icons/io5";

export default function Send({ app }: { app: { userData: any, setUserData: any, session: any, supabase: any, authData: any, subPage: any, setSubPage: any, setLoaded: any, setSelectedTransaction: any } }) {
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

  async function search1(text: any) {
    if (text.length > 16) return;
    setNickname(text);
    if (text.length == 0) {
      setCards([]);
      return;
    }
    const { data: user, error: userErr } = await app.supabase
      .from('users')
      .select("id, passid, nickname")
      .eq('nickname', text)
      .single()
    if (user == null) {
      setCards([]);
      return;
    }
    const { data: cards1, error: cardsErr } = await app.supabase
      .from('cards')
      .select()
      .contains('access', [user?.passid])
    setCards(cards1);
  }

  async function search2(text: any) {
    if (text.length > 4) return;
    setNumber(text);
    if (text.length == 0) {
      setCards([]);
      return;
    }
    const { data: user, error: userErr } = await app.supabase
      .from('cards')
      .select()
      .eq('number', text)
      .single()
    if (user == null) {
      setCards([]);
      return;
    }
    if (card?.id == user?.id) {
      setCards([]);
      return;
    }
    setCards(user);
  }

  const [mode, setMode] = useState<any>(1);
  const [number, setNumber] = useState<any>();
  const [nickname, setNickname] = useState<any>();
  const [notification, setNotification] = useState<any>();
  const [cardSelect, setCardSelect] = useState<any>(0);
  const [cardSelectName, setCardSelectName] = useState<any>();
  const [comment, setComment] = useState<any>();
  const [money, setMoney] = useState<any>();
  const [cards, setCards] = useState<any>();
  const [selectFrom, setSelectFrom] = useState<any>(0);

  const [loadingButton, setLoadingButton] = useState(false);

  async function pay() {
    if (loadingButton) return;
    setLoadingButton(true);
    let response: any = null;
    if (mode == 1) {
      if (comment != null) {
        response = await fetch("https://api.gooseland.cc:18000/transactionAdd?from=" + card[selectFrom]?.number + "&to=" + cardSelect + "&money=" + money + "&who=" + app.authData?.passid + "&session=" + app.session + "&comment=" + comment).catch((error) => {
          setNotification("API кошелька недоступно")
          setTimeout(() => {
            setNotification(null)
            setLoadingButton(false);
          }, 4000)
          return;
        });
      } else {
        response = await fetch("https://api.gooseland.cc:18000/transactionAdd?from=" + card[selectFrom]?.number + "&to=" + cardSelect + "&money=" + money + "&who=" + app.authData?.passid + "&session=" + app.session).catch((error) => {
          setNotification("API кошелька недоступно")
          setTimeout(() => {
            setNotification(null)
            setLoadingButton(false);
          }, 4000)
          return;
        });
      }
    } else if (mode == 2) {
      if (comment != null) {
        response = await fetch("https://api.gooseland.cc:18000/transactionAdd?from=" + card[selectFrom]?.number + "&to=" + cards?.number + "&money=" + money + "&who=" + app.authData?.passid + "&session=" + app.session + "&comment=" + comment).catch((error) => {
          setNotification("API кошелька недоступно")
          setTimeout(() => {
            setNotification(null)
            setLoadingButton(false);
          }, 4000)
          return;
        });
      } else {
        response = await fetch("https://api.gooseland.cc:18000/transactionAdd?from=" + card[selectFrom]?.number + "&to=" + cards?.number + "&money=" + money + "&who=" + app.authData?.passid + "&session=" + app.session).catch((error) => {
          setNotification("API кошелька недоступно")
          setTimeout(() => {
            setNotification(null)
            setLoadingButton(false);
          }, 4000)
          return;
        });
      }
    }

    let commits = await response.json();
    if (commits?.err != null) {
      if (commits?.err == "noargs") {
        setNotification("Серверная ошибка NA")
        setTimeout(() => {
          setNotification(null)
          setLoadingButton(false);
        }, 4000)
      }
      if (commits?.err == "noallow") {
        setNotification("Серверная ошибка NL")
        setTimeout(() => {
          setNotification(null)
          setLoadingButton(false);
        }, 4000)
      }
      if (commits?.err == "cardnotfound") {
        setNotification("Карта не найдена")
        setTimeout(() => {
          setNotification(null)
          setLoadingButton(false);
        }, 4000)
      }
      if (commits?.err == "nomoney") {
        setNotification("Недостаточно средств")
        setTimeout(() => {
          setNotification(null)
          setLoadingButton(false);
        }, 4000)
      }
      if (commits?.err == "noaccess") {
        setNotification("Нет доступа к карте")
        setTimeout(() => {
          setNotification(null)
          setLoadingButton(false);
        }, 4000)
      }
      if (commits?.err == "auth") {
        setNotification("Ошибка авторизации")
        setTimeout(() => {
          setNotification(null)
          setLoadingButton(false);
        }, 4000)
      }
    } else {
      app.setSelectedTransaction(commits);
      app.setSubPage(7);
    }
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
            </div>
          </div>
          <div className="flex flex-col justify-between gap-2 w-full h-full pb-2">
            <div className="flex flex-col w-full gap-4">
              {card?.length > 0 &&
                <>
                  {card[selectFrom] != null &&
                    <div className="flex justify-between pb-7 gap-2 w-full select-none p-4 rounded-2xl bg-dark2">
                      <div className="flex flex-col justify-center h-full mt-2">
                        {selectFrom > 0 &&
                          <div onClick={() => {
                            if (loadingButton) return;
                            if (cardSelect > 0) return;
                            setSelectFrom((prev: any) => prev - 1)
                          }} className="p-4 bg-dark5 hover:bg-dark4 cursor-pointer select-none rounded-2xl"><FaArrowLeft /></div>
                        }
                      </div>
                      <div className="flex flex-col items-center gap-2">
                        <div className="text-dark3 font-bold text-xl truncate">{card[selectFrom]?.name}</div>
                        {card[selectFrom]?.money == null ?
                          <div className="text-5xl flex items-end font-bold gap-1"><div className="w-10 h-full bg-dark4 animate-pulse rounded-2xl"></div><span className="text-4xl text-dark3">грошъ</span></div>
                          :
                          <div className="text-5xl flex items-end font-bold gap-1"><div>{numberWithSpaces(Math.floor(card[selectFrom]?.money))}<span className="text-4xl">,{card[selectFrom]?.money?.toFixed(2)?.toString().split('.')[1]}</span></div><span className="text-4xl text-dark3">грошъ</span></div>
                        }
                      </div>
                      <div className="flex flex-col justify-center h-full mt-2">
                        {selectFrom < (card?.length - 1) &&
                          <div onClick={() => {
                            if (loadingButton) return;
                            if (cardSelect > 0) return;
                            setSelectFrom((prev: any) => prev + 1)
                          }} className="p-4 bg-dark5 hover:bg-dark4 cursor-pointer select-none rounded-2xl"><FaArrowRight /></div>
                        }
                      </div>
                    </div>
                  }
                </>
              }
              <div className="grid grid-cols-2 gap-4 p-2 rounded-2xl bg-dark2">
                <div onClick={() => {
                  if (loadingButton) return;
                  if (cardSelect > 0) return;
                  setCards([]);
                  setMode(1);
                }} className={"rounded-2xl p-3 text-center font-semibold cursor-pointer select-none " + (mode == 1 ? "bg-blue-500" : "hover:bg-dark4")}>По никнейму</div>
                <div onClick={() => {
                  if (loadingButton) return;
                  if (cardSelect > 0) return;
                  setCards([]);
                  setMode(2);
                }} className={"rounded-2xl p-3 text-center font-semibold cursor-pointer select-none " + (mode == 2 ? "bg-blue-500" : "hover:bg-dark4")}>По номеру карты</div>
              </div>
              {mode == 1 &&
                <div className="flex items-center gap-2">
                  <div onClick={() => search1(app.authData?.nickname)}><NextImage onError={(e) => {
                    e.currentTarget.srcset = "/Steve1.webp";
                  }} width={48} height={48} inAdmin={true} alt='profile avatar' src={'https://avatar.spworlds.ru/face/512/' + (nickname)} /></div>
                  <input disabled={loadingButton} placeholder="Введите никнейм" value={nickname} maxLength={16} onChange={(e) => search1(e.target.value)} className="rounded-2xl h-12 border-none w-full bg-dark2" />
                </div>
              }
              {mode == 2 &&
                <div className="flex items-center gap-2">
                  <input disabled={loadingButton} type="number" placeholder="Введите номер карты" value={number} maxLength={16} onChange={(e) => search2(e.target.value)} className="rounded-2xl h-12 border-none w-full bg-dark2" />
                </div>
              }
              {(cardSelect == 0 && mode == 1) &&
                <div className="flex gap-2 overflow-x-auto select-none">
                  {cards?.map((card1: any) => {
                    if (card[selectFrom].id != card1.id) return (
                      <div onClick={() => {
                        if (loadingButton) return;
                        setCardSelect(card1?.number)
                        setCardSelectName(card1?.name);
                      }} className="flex flex-col p-4 w-32 h-32 justify-between gap-2 rounded-2xl" style={{ background: getColor(card1?.color) }}>
                        <div className="truncate">{card1?.name}</div>
                        <div className="w-full flex justify-end">{formatNumber(card1?.number)}</div>
                      </div>
                    )
                  })}
                </div>
              }
              {(cardSelect > 0 && mode == 1) &&
                <div className="flex flex-col gap-2">
                  <div className="flex justify-between items-center gap-2">
                    <div onClick={() => {
                      if (loadingButton) return
                      setCardSelect(0);
                      setCardSelectName("");
                    }} className="bg-dark5 hover:bg-dark4 cursor-pointer flex justify-center items-center p-4 rounded-2xl"><FaArrowLeft /></div>
                    <div className="rounded-xl p-2 bg-blue-500">{cardSelectName} ({formatNumber(cardSelect)})</div>
                  </div>
                  <div><input type="number" placeholder="Укажите сумму" value={money} onChange={(e) => setMoney(e.target.value)} className="rounded-2xl h-12 border-none w-full bg-dark2" /></div>
                  <div><input placeholder="Введите комментарий (если надо)" value={comment} onChange={(e) => setComment(e.target.value)} className="rounded-2xl h-12 border-none w-full bg-dark2" /></div>
                </div>
              }
              {(cards?.id > 0 && mode == 2) &&
                <div className="flex flex-col gap-2">
                  <div className="flex justify-between items-center gap-2">
                    <div className="rounded-xl p-2 bg-blue-500 w-full">{cards?.name} ({formatNumber(cards?.id)})</div>
                  </div>
                  <div><input disabled={loadingButton} type="number" placeholder="Укажите сумму" value={money} onChange={(e) => setMoney(e.target.value)} className="rounded-2xl h-12 border-none w-full bg-dark2" /></div>
                  <div><input disabled={loadingButton} placeholder="Введите комментарий (если надо)" value={comment} onChange={(e) => setComment(e.target.value)} className="rounded-2xl h-12 border-none w-full bg-dark2" /></div>
                </div>
              }
            </div>
            {((cardSelect > 0) && money >= 0.001 && mode == 1) &&
              <>
                {loadingButton ?
                  <div className="bg-green-500 bg-opacity-50 h-[60px] select-none p-4 rounded-2xl flex justify-center font-bold text-lg"><div className="animate-spin"><AiOutlineLoading /></div></div>
                  :
                  <div onClick={() => pay()} className="bg-green-500 hover:bg-green-600 cursor-pointer select-none p-4 rounded-2xl flex justify-center font-bold text-lg">Отправить</div>
                }
              </>
            }
            {((cards?.id > 0) && money >= 0.001 && mode == 2) &&
              <>
                {loadingButton ?
                  <div className="bg-green-500 bg-opacity-50 h-[60px] select-none p-4 rounded-2xl flex justify-center font-bold text-lg"><div className="animate-spin"><AiOutlineLoading /></div></div>
                  :
                  <div onClick={() => pay()} className="bg-green-500 hover:bg-green-600 cursor-pointer select-none p-4 rounded-2xl flex justify-center font-bold text-lg">Отправить</div>
                }
              </>
            }
          </div>
          {notification != null &&
            <div className="absolute bottom-0 left-0 w-full flex justify-center mb-24 px-4">
              <div className="p-2 rounded-lg bg-dark2 border border-dark3 w-full">{notification}</div>
            </div>
          }
        </section>
      }
    </>
  )
}