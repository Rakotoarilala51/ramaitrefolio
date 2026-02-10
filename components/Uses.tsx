import { uses } from "@/data/uses";

export default function Uses() {
  return (
    <div>
      <h2 className="font-bold text-zinc-50 mb-2">Uses</h2>
      {uses.map((item) => (
        <div key={item.title} className="my-8">
          <h4 className="text-base font-bold text-zinc-100">{item.title}</h4>
          <p className="text-sm text-zinc-400 leading-loose">
            {item.description}
          </p>
        </div>
      ))}
    </div>
  );
}