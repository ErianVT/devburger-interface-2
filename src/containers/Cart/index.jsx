import Logo from '../../assets/logo-cor-glow.png'
import { CartItems } from '../../components/CartItems'
import { Banner, Container, Content, Title } from './styles'

export function Cart() {
	return (
		<Container>
			<Banner>
				<img src={Logo} alt="Logo devburger" />
			</Banner>
			<Title>Checkout - Pedido</Title>
			<Content>
				<CartItems />
				{/*	<CartResume /> */}
			</Content>
		</Container>
	)
}
