
import {Container, Table} from "reactstrap";

const MenuTable = ({items}) => {

return(

    <div className="menu-wrapper">
        <Container id="menu-tableContainer">
            <Table dark striped bordered responsive className="text-center">
                <thead>
                <tr>
                    <th>Item</th>
                    <th>Name</th>
                    <th>Description</th>
                    <th>Price</th>
                </tr>
                </thead>
                <tbody>
                {items.map(item => (
                    <tr key={item.id}>
                        <td>{item.image}</td>
                        <td>{item.name}</td>
                        <td>{item.description}</td>
                        <td>{item.price}</td>
                    </tr>
                ))}
                </tbody>
            </Table>
        </Container>
    </div>
    )
}

export default MenuTable;