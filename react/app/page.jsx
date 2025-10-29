import LikeButton from "./like-button";
import Counter from './counter';

const Header = ({ title }) => <h1>{title ?? 'Default title'}</h1>;

export default function HomePage() {
    const names = ['Corry Palmer', 'Arica Uriarte', 'Rocky Palmer'];

    return (
        <div>
            <Header title="Develop. Preview. Ship." />
            <ul>
                {names.map(name => (<li key={name}>{name}</li>))}
            </ul>
            <LikeButton />
            <Counter up={12} down={-7} start={3} label="Current value" />
        </div>
    )
}
