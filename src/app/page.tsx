'use client';

import Head from 'next/head';
import * as React from 'react';
import dynamic from 'next/dynamic';
import useLocalStorage from 'use-local-storage';
import RealtimeStatus from '../components/RealtimeStatus';
import IDCardLanding from '@/components/IDCardLanding';
import PassportLanding from '@/components/PassportLanding';
import RatingLanding from '@/components/RatingLanding';
import LandingHeader from '@/components/LandingHeader';
import { FaCoins, FaCrown, FaDonate, FaLink, FaQuestion, FaStar, FaUser, FaVoteYea } from 'react-icons/fa';
import { createClientComponentClient } from '@supabase/auth-helpers-nextjs';
import Vote from '@/components/Vote';
import { MdAdd, MdCancel, MdPublic } from 'react-icons/md';
import { FaAnglesUp, FaArrowsRotate, FaBoltLightning, FaHashtag, FaTicketSimple, FaTrophy, FaWallet } from 'react-icons/fa6';
import SecurityAuth, { AVauthC } from '@/components/SecurityAuth';
import GroshCoin from "../../public/groshcoin.svg";
import { GiGoose } from 'react-icons/gi';
import { IoCloseCircle } from 'react-icons/io5';
import moment from 'moment';
import Clicker from '@/app/Clicker';
import ClickerCard from '@/app/ClickerCard';
import SendCard from '@/app/SendCard';
import Send from '@/app/Send';
import Exchange from '@/app/Exchange';
import TransactionInfo from '@/app/TransactionInfo';
import Deposit from '@/app/Deposit';
import TransactionProc from '@/app/TransactionProc';

export default function HomePage() {
  //const [authData, setAuthData] = useLocalStorage<any>("authdata", {});
  const [authData, setAuthData] = React.useState<any>();
  const [session, setSession] = useLocalStorage<any>("session", "");
  const supabase = createClientComponentClient();
  const [loaded, setLoaded] = React.useState(false);

  async function loadPolls(authData: any) {
    update(authData?.id);
    const { data, error } = await supabase
      .from('users')
      .select()
      .eq("deactive", false)
      .order("coins", { ascending: false })
    setLoaded(true)
  }

  async function update(userID: any) {
    const { data: usr, error } = await supabase
      .from('users')
      .select()
      .eq('id', userID)
      .single()
    setUserData(usr);
    let cardsArr = 0;
    const { data: cardF, error: cardFErr } = await supabase
      .from('cards')
      .select()
      .contains('access', [usr?.passid])
    if (cardF != null) {
      for (let b = 0; b < cardF?.length; b++) {
        cardsArr += cardF[b]?.money;
      }
    }
    cardsArr += (Math.floor((usr?.coins / 1000)));
    setMyMoney(cardsArr);
    const { data: a1 } = await supabase
      .from('users')
      .select()
      .eq('deactive', false)
      .order("coins", { ascending: false })
    setLoaded(true);
    //setCoins(data?.coins)
  }

  const [subPage, setSubPage] = React.useState(0);
  const [userData, setUserData] = React.useState<any>();
  const [selectedCard, setSelectedCard] = React.useState<any>();
  const [selectedTransaction, setSelectedTransaction] = React.useState<any>();

  const [myMoney, setMyMoney] = React.useState<any>();
  const [prev, setPrev] = React.useState<any>(0);

  return (
    <main className='bg-dark h-screen'>
      {!loaded &&
        <div className='w-screen h-screen bg-dark z-[10] text-white flex flex-col justify-center items-center gap-4 px-8'>
          <div className='animate-pulse'><FaWallet size={128} /></div>
        </div>
      }
      <SecurityAuth authData={{ data: authData, setData: setAuthData, authCallback: loadPolls }} />
      <Head>
        <title>Hi</title>
      </Head>
      {loaded &&
        <section className='z-[3] relative bg-dark flex flex-col justify-between min-w-screen h-full pt-2 pb-2 mx-auto text-white md:w-[768px]'>
          <LandingHeader passport={{ authData }} />
          {subPage == 0 &&
            <div className='absolute ml-2'>
              <div onClick={() => {
                update(authData?.id);
              }} className='bg-dark5 hover:bg-dark4 cursor-pointer rounded-md p-2'><FaArrowsRotate size={22} /></div>
            </div>
          }
          {subPage == 0 &&
            <Clicker app={{ userData: userData, setUserData: setUserData, session: session, supabase: supabase, authData: authData, subPage: subPage, setSubPage: setSubPage, setLoaded: setLoaded, selectedCard: selectedCard, setSelectedCard: setSelectedCard, myMoney: myMoney, setMyMoney: setMyMoney, selectedTransaction: selectedTransaction, setSelectedTransaction: setSelectedTransaction, setPrev: setPrev }} />
          }
          {subPage == 1 &&
            <ClickerCard app={{ userData: userData, setUserData: setUserData, session: session, supabase: supabase, authData: authData, subPage: subPage, setSubPage: setSubPage, setLoaded: setLoaded, selectedCard: selectedCard, setSelectedCard: setSelectedCard, selectedTransaction: selectedTransaction, setSelectedTransaction: setSelectedTransaction, setPrev: setPrev }} />
          }
          {subPage == 2 &&
            <SendCard app={{ userData: userData, setUserData: setUserData, session: session, supabase: supabase, authData: authData, subPage: subPage, setSubPage: setSubPage, setLoaded: setLoaded, selectedCard: selectedCard, setSelectedCard: setSelectedCard, setSelectedTransaction: setSelectedTransaction }} />
          }
          {subPage == 3 &&
            <Send app={{ userData: userData, setUserData: setUserData, session: session, supabase: supabase, authData: authData, subPage: subPage, setSubPage: setSubPage, setLoaded: setLoaded, setSelectedTransaction: setSelectedTransaction }} />
          }
          {subPage == 4 &&
            <Exchange app={{ userData: userData, setUserData: setUserData, session: session, supabase: supabase, authData: authData, subPage: subPage, setSubPage: setSubPage, setLoaded: setLoaded }} />
          }
          {subPage == 5 &&
            <TransactionInfo app={{ userData: userData, setUserData: setUserData, session: session, supabase: supabase, authData: authData, subPage: subPage, setSubPage: setSubPage, setLoaded: setLoaded, selectedTransaction: selectedTransaction, setSelectedTransaction: setSelectedTransaction, prev: prev, setPrev: setPrev }} />
          }
          {subPage == 6 &&
            <Deposit app={{ userData: userData, setUserData: setUserData, session: session, supabase: supabase, authData: authData, subPage: subPage, setSubPage: setSubPage, setLoaded: setLoaded }} />
          }
          {subPage == 7 &&
            <TransactionProc app={{ userData: userData, setUserData: setUserData, session: session, supabase: supabase, authData: authData, subPage: subPage, setSubPage: setSubPage, setLoaded: setLoaded, selectedTransaction: selectedTransaction, setSelectedTransaction: setSelectedTransaction, prev: prev, setPrev: setPrev }} />
          }
        </section>
      }
    </main>
  );
}