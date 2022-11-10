export const addTokenToWallet = (tokenSymbol: string, tokenAddress: string) => async () => {
  const host = window.location.origin;
  const tokenImage = `${host}/leafCoin.svg`;

  if (window.ethereum) {
    try {
      await window.ethereum.request({
        method: 'wallet_watchAsset',
        params: {
          type: 'ERC20',
          options: {
            address: tokenAddress,
            symbol: tokenSymbol,
            decimals: 18,
            image: tokenImage,
          },
        },
      });
    } catch (error) {
      console.log(error);
    }
  }
};
