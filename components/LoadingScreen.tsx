export default function LoadingScreen({ message }: { message: string }) {
  return (
    <div className="flex flex-1 items-center justify-center">
      <div className="rounded-[24px] bg-black/35 px-6 py-8 text-center text-sm text-white/80 backdrop-blur-sm">
        {message}
      </div>
    </div>
  );
}
