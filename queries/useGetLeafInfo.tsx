import { useQuery } from 'react-query';
import { BaseProvider } from '@ethersproject/providers';
import leafContract from 'abis/leafContract';
import uniswapPairContract from 'abis/uniswapPairContract';
import priceFeedContract from 'abis/priceFeedContract';
import { ethers } from 'ethers';
import { networkDetails, defaultNetwork, defaultProvider } from 'utils/constants';
import { useAccount } from 'wagmi';

const initialLeafInfo = {
  totalSupply: '0',
  circulatingSupply: 0,
  leafLiquidity: '0',
  leafPrice: 0,
  userBalance: 0,
};

async function fetchLeafInfo(userAddress: string | undefined, provider: BaseProvider | null, chainId: number | null) {
  try {
    if (!provider) {
      throw new Error('No provider');
    } else if (!chainId) {
      throw new Error('Cannot get Chain ID');
    } else {
      const leafTokenContract = new ethers.Contract(networkDetails[chainId].leafToken, leafContract, provider);
      const totalSupply = (await leafTokenContract.functions.totalSupply()) / Math.pow(10, 18);
      let userBalance = 0;
      if (userAddress) {
        userBalance = (await leafTokenContract.functions.balanceOf(userAddress)) / Math.pow(10, 18);
      }
      const vestingBalance =
        (await leafTokenContract.functions.balanceOf(networkDetails[chainId].vestingFactory)) / Math.pow(10, 18);
      const circulatingSupply = totalSupply - vestingBalance;
      const leafLiquidity =
        (await leafTokenContract.functions.balanceOf(networkDetails[chainId].leafEthPool)) / Math.pow(10, 18);
      const leafEthPoolContract = new ethers.Contract(
        networkDetails[chainId].leafEthPool,
        uniswapPairContract,
        provider
      );
      const reserves = await leafEthPoolContract.functions.getReserves();
      const ethPriceFeedContract = new ethers.Contract(
        networkDetails[chainId].ethPriceFeed,
        priceFeedContract,
        provider
      );
      const data = await ethPriceFeedContract.functions.latestRoundData();
      const leafPrice = (reserves[1] / reserves[0]) * Number(ethers.utils.formatUnits(data[1], 8));
      return {
        totalSupply,
        circulatingSupply,
        leafLiquidity,
        leafPrice,
        userBalance,
      };
    }
  } catch (error) {
    console.error(error);
    return initialLeafInfo;
  }
}

export default function useGetLeafInfo() {
  const [{ data: accountData }] = useAccount();

  return useQuery(['leafInfo', accountData?.address, defaultNetwork], () =>
    fetchLeafInfo(accountData?.address, defaultProvider, defaultNetwork)
  );
}
