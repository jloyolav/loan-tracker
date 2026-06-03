import { Box, Circle, Flex, HStack, Spacer, Text } from "@chakra-ui/react";
import { LuChevronRight } from "react-icons/lu";
import { Link } from "react-router-dom";
import type { Debtor } from "../types";
import { formatCurrency } from "../utils/format";
import { balanceColors, brand } from "../utils/theme";

interface Props {
  debtor: Debtor;
}

export default function DebtorCard({ debtor }: Props) {
  const initials = debtor.name
    .split(" ")
    .slice(0, 2)
    .map((word) => word[0]?.toUpperCase() ?? "")
    .join("");

  return (
    <Link to={`/debtors/${debtor.id}`}>
      <Box
        borderWidth="1px"
        borderRadius="xl"
        p={4}
        bg="surface.card"
        borderColor="surface.border"
        _hover={{
          boxShadow: brand.cardHoverShadow,
          borderColor: "brand.hoverBorder",
          transform: "translateY(-1px)",
          _dark: { boxShadow: brand.cardHoverShadowDark },
        }}
        transition="all 0.18s ease"
        cursor="pointer"
      >
        <Flex align="center" gap={3}>
          <Circle
            size={10}
            flexShrink={0}
            style={{ background: brand.avatarGradientLight }}
            _dark={{ style: { background: brand.avatarGradientDark } } as object}
          >
            <Text
              fontSize="sm"
              fontWeight="700"
              color="brand.strong"
            >
              {initials || "?"}
            </Text>
          </Circle>

          <Text fontWeight="600" fontSize="sm" color="text.body">
            {debtor.name}
          </Text>

          <Spacer />

          <HStack gap={2}>
            <Text
              fontWeight="700"
              fontSize="sm"
              color={debtor.balance >= 0 ? balanceColors.positive : balanceColors.negative}
            >
              {formatCurrency(debtor.balance)}
            </Text>
            <Box color="text.icon">
              <LuChevronRight size={16} />
            </Box>
          </HStack>
        </Flex>
      </Box>
    </Link>
  );
}
