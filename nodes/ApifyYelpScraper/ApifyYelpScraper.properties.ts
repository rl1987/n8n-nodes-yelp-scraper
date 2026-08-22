import { IExecuteFunctions, INodeProperties } from 'n8n-workflow';

/**
 * Build the Apify Actor input from node parameters.
 * Only the real Actor inputs are sent; Output / Fields shape the returned
 * data and are not part of the Actor input.
 */
export function buildActorInput(
	context: IExecuteFunctions,
	itemIndex: number,
	defaultInput: Record<string, any>,
): Record<string, any> {
	const input: Record<string, any> = {
		...defaultInput,
		maxItems: context.getNodeParameter('maxItems', itemIndex, 40),
		includeDetails: context.getNodeParameter('includeDetails', itemIndex, false),
		includeReviews: context.getNodeParameter('includeReviews', itemIndex, false),
	};

	const term = context.getNodeParameter('term', itemIndex, '') as string;
	if (term) input.term = term;

	const location = context.getNodeParameter('location', itemIndex, '') as string;
	if (location) input.location = location;

	return input;
}

const resourceProperties: INodeProperties[] = [
	{
		displayName: 'Resource',
		name: 'resource',
		type: 'options',
		noDataExpression: true,
		options: [
			{
				name: 'Business',
				value: 'business',
			},
		],
		default: 'business',
	},
	{
		displayName: 'Operation',
		name: 'operation',
		type: 'options',
		noDataExpression: true,
		displayOptions: {
			show: {
				resource: ['business'],
			},
		},
		options: [
			{
				name: 'Search',
				value: 'search',
				action: 'Search businesses',
				description: 'Search Yelp local businesses by location and term and return one item per result',
			},
		],
		default: 'search',
	},
];

const actorProperties: INodeProperties[] = [
	{
		displayName: 'Search Term',
		name: 'term',
		type: 'string',
		default: 'coffee',
		placeholder: 'e.g. coffee, plumbers, sushi',
		description: "What to search for, e.g. 'coffee', 'plumbers', 'sushi'",
		displayOptions: { show: { resource: ['business'], operation: ['search'] } },
	},
	{
		displayName: 'Location',
		name: 'location',
		type: 'string',
		default: 'San Francisco, CA',
		placeholder: 'e.g. San Francisco, CA',
		description: 'City, neighborhood, address, or ZIP',
		displayOptions: { show: { resource: ['business'], operation: ['search'] } },
	},
	{
		displayName: 'Include Full Business Detail',
		name: 'includeDetails',
		type: 'boolean',
		default: false,
		description:
			'Whether to fetch full business-detail-page fields. Off by default for speed; each enriched business is billed as an additional event.',
		displayOptions: { show: { resource: ['business'], operation: ['search'] } },
	},
	{
		displayName: 'Include Reviews',
		name: 'includeReviews',
		type: 'boolean',
		default: false,
		description:
			'Whether to fetch reviews for each business. Off by default for speed; each business with reviews is billed as an additional event.',
		displayOptions: { show: { resource: ['business'], operation: ['search'] } },
	},
	{
		displayName: 'Max Items',
		name: 'maxItems',
		type: 'number',
		default: 40,
		typeOptions: { minValue: 0 },
		description: 'Maximum number of businesses to scrape. 0 = as many as the API paginates.',
		displayOptions: { show: { resource: ['business'], operation: ['search'] } },
	},
];

const outputProperties: INodeProperties[] = [
	{
		displayName: 'Output',
		name: 'output',
		type: 'options',
		noDataExpression: true,
		displayOptions: { show: { resource: ['business'], operation: ['search'] } },
		options: [
			{
				name: 'Raw',
				value: 'raw',
				description: 'Return every field the API produces for each business',
			},
			{
				name: 'Selected Fields',
				value: 'selected',
				description: 'Choose exactly which fields to return',
			},
			{
				name: 'Simplified',
				value: 'simplified',
				description: 'Return a compact set of the most useful business fields',
			},
		],
		default: 'simplified',
		description: 'How much data to return for each business',
	},
	{
		displayName: 'Fields to Include',
		name: 'fields',
		type: 'multiOptions',
		displayOptions: {
			show: { resource: ['business'], operation: ['search'], output: ['selected'] },
		},
		options: [
			{ name: 'Address', value: 'address' },
			{ name: 'Address 2', value: 'address2' },
			{ name: 'Alias', value: 'alias' },
			{ name: 'Categories', value: 'categories' },
			{ name: 'City', value: 'city' },
			{ name: 'Country', value: 'country' },
			{ name: 'ID', value: 'id' },
			{ name: 'Is Closed', value: 'is_closed' },
			{ name: 'Latitude', value: 'latitude' },
			{ name: 'Longitude', value: 'longitude' },
			{ name: 'Name', value: 'name' },
			{ name: 'Phone', value: 'phone' },
			{ name: 'Photo Count', value: 'photo_count' },
			{ name: 'Price', value: 'price' },
			{ name: 'Primary Photo', value: 'primary_photo' },
			{ name: 'Rating', value: 'rating' },
			{ name: 'Review Count', value: 'review_count' },
			{ name: 'State', value: 'state' },
			{ name: 'URL', value: 'url' },
			{ name: 'Zip', value: 'zip' },
		],
		default: ['name', 'rating', 'review_count', 'price', 'phone', 'address', 'city', 'url'],
		description: 'Which fields to return when Output is set to Selected Fields',
	},
];

const authenticationProperties: INodeProperties[] = [
	{
		displayName: 'Authentication',
		name: 'authentication',
		type: 'options',
		options: [
			{
				name: 'API Key',
				value: 'apifyApi',
			},
			{
				name: 'OAuth2',
				value: 'apifyOAuth2Api',
			},
		],
		default: 'apifyApi',
		description: 'Choose which authentication method to use',
	},
];

export const properties: INodeProperties[] = [
	...resourceProperties,
	...actorProperties,
	...outputProperties,
	...authenticationProperties,
];
