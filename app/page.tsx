import style from '@/app/home.module.css';
import Image from 'next/image';

export default function Home()
{
  return(
    <>
    <h1 className={style.heading}>Hello</h1>
    <Image
    src="/wallpaperjesus.avif"
    alt='HelloWolrd'
    width={300}
    height={400}
    />
    </>
  )
} 