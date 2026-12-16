import {
	ListBulletsIcon,
	ListPlusIcon,
	ReceiptIcon,
} from '@phosphor-icons/react'

export const navLinks = [
	{
		id: 1,
		label: 'Pedidos',
		path: '/admin/pedidos',
		icon: <ReceiptIcon />,
	},
	{
		id: 2,
		label: 'Produtos',
		path: '/admin/produtos',
		icon: <ListBulletsIcon />,
	},
	{
		id: 3,
		label: 'Adicionar Produto',
		path: '/admin/novo-produto',
		icon: <ListPlusIcon />,
	},
]
