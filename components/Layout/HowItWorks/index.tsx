import Image from 'next/image';
import { DisclosureState } from 'ariakit';
import leafCoin from 'public/leafCoin.svg';
import uniswap from 'public/uniswap.svg';
import useGetLeafInfo from 'queries/useGetLeafInfo';
import { networkDetails, defaultNetwork } from 'utils/constants';
import { addTokenToWallet } from 'utils/addTokenToWallet';

// TODO add translations
export default function HowItWorks({ onboardDialog }: { onboardDialog: DisclosureState }) {
  const { data, isLoading, error } = useGetLeafInfo();
  const pros = [
    {
      name: 'Total Supply',
      description: data ? new Intl.NumberFormat('en-US').format(Number(data.totalSupply)) : '-',
    },
    {
      name: 'Circulating Supply',
      description: data ? new Intl.NumberFormat('en-US').format(Number(data.circulatingSupply)) : '-',
    },
    {
      name: 'Holder Count',
      description: '1,000,000',
    },
    {
      name: 'LEAF Liquidity',
      description: data ? new Intl.NumberFormat('en-US').format(Number(data.leafLiquidity)) : '-',
    },
  ];

  return (
    <div className="mb-[-5rem] flex flex-col items-center justify-between gap-16 bg-lc-primary bg-opacity-40 p-10 text-lc-black dark:bg-lc-black dark:bg-opacity-60 dark:text-lc-white sm:p-20 sm:!py-[4.5rem] xl:p-24">
      <div className="space-y-6 xl:space-y-4">
        <h2 className="font-exo mx-auto flex flex-col text-center text-[2.5rem] leading-[3rem]">
          <span className="font-bold">TOKENOMICS</span>
        </h2>
      </div>

      <div className="flex flex-col gap-4 lg:w-full lg:flex-row">
        <article
          key={'LEAF price'}
          className="flex max-w-xl flex-1 flex-col flex-nowrap gap-4 rounded-[0.375rem] bg-lc-primary bg-opacity-40 p-6 text-xl dark:bg-lc-black sm:flex-row sm:items-center sm:gap-10 lg:w-full lg:max-w-full"
        >
          <div className="w-[52px] flex-shrink-0 self-center sm:w-[88px] sm:self-start">
            <Image src={leafCoin} alt={leafCoin} objectFit="contain" />
          </div>
          <div className="flex flex-col gap-2 text-center sm:gap-[0.625rem] sm:text-left">
            <h2 className="font-exo text-[1.875rem] font-bold">{'LEAF price'}</h2>
            <p className="text-lc-blue dark:text-lc-primary">
              {data ? `$${new Intl.NumberFormat('en-US').format(data.leafPrice)}` : '-'}
            </p>
          </div>
        </article>
        <article
          key={'Buy LEAF on Uniswap'}
          className="flex max-w-xl flex-1 flex-col flex-nowrap gap-4 rounded-[0.375rem] bg-lc-primary bg-opacity-40 p-6 text-xl dark:bg-lc-black sm:flex-row sm:items-center sm:gap-10 lg:w-full lg:max-w-full"
        >
          <div className="w-[52px] flex-shrink-0 self-center sm:w-[88px] sm:self-start">
            <Image src={uniswap} alt={uniswap} objectFit="contain" />
          </div>
          <div className="flex flex-col gap-2 text-center sm:gap-[0.625rem] sm:text-left">
            <h2 className="font-exo text-[1.875rem] font-bold text-lc-blue underline dark:text-lc-primary">
              <a href={'https://app.uniswap.org/#/swap?inputCurrency=ETH&outputCurrency=LEAF'} target="blank">
                {'Buy LEAF on Uniswap'}
              </a>
            </h2>
          </div>
        </article>
      </div>

      <div className="flex w-full flex-col">
        <button
          className="nav-button mx-auto w-full max-w-[26.25rem] dark:bg-lp-secondary dark:text-lp-black lg:mt-[1.875rem] lg:mb-[3.5rem]"
          onClick={addTokenToWallet('LEAF', networkDetails[defaultNetwork].leafToken)}
        >
          Add LEAF on MetaMask
        </button>
      </div>

      <div className="grid grid-cols-1 gap-[0.625rem] lg:w-full lg:grid-cols-2">
        {pros.map((pro) => (
          <article
            key={pro.name}
            className="col-span-1 flex max-w-xl flex-col gap-[0.625rem] rounded-[0.375rem] bg-lc-white p-8 text-center text-xl dark:bg-lc-gray dark:bg-opacity-40 lg:max-w-full"
          >
            <h2 className="font-exo text-[1.875rem] font-bold">{pro.name}</h2>
            <p className="text-lc-blue dark:text-lc-primary">{pro.description}</p>
          </article>
        ))}
      </div>
    </div>
  );
}
