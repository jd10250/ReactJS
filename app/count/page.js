import Counter from '../components/counter';

export default function CountPage() {
    return (
        <main className="p-8">
            <h1 className="text-4xl font-bold">Counters</h1>
            <Counter step={1} color="blue" />
            <Counter step={2} color="green" />
        </main>
    );
}