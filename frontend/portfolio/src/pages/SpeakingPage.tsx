import { Box, Link, Stack, Text } from '@chakra-ui/react';
import { PageHeader } from '../components/site/Section';
import { talks } from '../data/site';
import { useTitle } from '../lib/useTitle';

export default function SpeakingPage() {
    useTitle('Speaking');

    return (
        <>
            <PageHeader title="Speaking">
                <Text color="fg.muted" lineHeight="1.7">
                    Talks and conference presentations on document intelligence and validating AI systems.
                </Text>
            </PageHeader>

            <Stack gap={8}>
                {talks.map((talk) => (
                    <Box key={`${talk.event}-${talk.title}`}>
                        {talk.href ? (
                            <Link href={talk.href} target="_blank" rel="noopener noreferrer" color="fg" fontWeight="medium" lineHeight="1.5">
                                {talk.title} ↗
                            </Link>
                        ) : (
                            <Text fontWeight="medium" lineHeight="1.5">{talk.title}</Text>
                        )}
                        <Text fontSize="sm" color="fg.muted" mt={1}>
                            {[talk.event, talk.place, talk.date].join(' · ')}
                        </Text>
                        <Text mt={2} color="fg.muted" lineHeight="1.65">
                            {talk.summary}
                        </Text>
                    </Box>
                ))}
            </Stack>
        </>
    );
}
