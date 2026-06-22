export default function ProductItem({item}) {
  return (
    <div>
    <img src= {item.thumbnail}
    className="w-full h-30 xl:h-full object-cover rounded-lg shadow-lg hover:scale-105 transition duration-250" alt={item.title} />
    <p>{item.title}</p>
    <p>{item.price}</p>
  </div>
  )
}
