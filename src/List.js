import Listitems from './Listitems'
const List = ({items}) => {
  return (
    <ul>
        {items.map(item => (
            <Listitems key={item.id} item={item} />
          ))}
    </ul>
  )
}

export default List