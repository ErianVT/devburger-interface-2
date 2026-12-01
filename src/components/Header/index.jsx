import { ShoppingCartIcon, UserCircleIcon } from '@phosphor-icons/react'

import {
	Container,
	Content,
	HeaderLink,
	LinkContainer,
	Logout,
	Navigation,
	Options,
	Profile,
} from './styles'

export function Header() {
	return (
		<Container>
			<Content>
				<Navigation>
					<div>
						<HeaderLink>Home</HeaderLink>
						<HeaderLink>Cardápio</HeaderLink>
					</div>
				</Navigation>
				<Options>
					<Profile>
						<UserCircleIcon color="#fff" size={30} />
						<div>
							<p>
								Olá, <span>Erian</span>
							</p>
							<Logout>Sair</Logout>
						</div>
					</Profile>
					<LinkContainer>
						<ShoppingCartIcon color="#fff" size={30} />
						<HeaderLink>Carrinho</HeaderLink>
					</LinkContainer>
				</Options>
			</Content>
		</Container>
	)
}
