import useGetLeafInfo from 'queries/useGetLeafInfo';

export default function MyWallet() {
  const { data, isLoading, error } = useGetLeafInfo();
  return (
    <div className="flex flex-row items-center bg-lc-primary bg-opacity-40 px-2 py-10 text-lc-black dark:bg-lc-black dark:bg-opacity-60 dark:text-lc-white md:px-8 lg:px-14 xl:px-28">
      <h1 className="font-exo mr-2">My LEAF balance:</h1>
      <p className="text-lc-blue dark:text-lc-primary">
        {data ? `${new Intl.NumberFormat('en-US').format(data.userBalance)}` : '-'}
      </p>
    </div>
  );
}
