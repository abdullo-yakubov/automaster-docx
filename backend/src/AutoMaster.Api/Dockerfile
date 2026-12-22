FROM mcr.microsoft.com/dotnet/sdk:10.0 AS build
WORKDIR /src
COPY ["AutoMaster.Api.csproj", "./"]
COPY ["../AutoMaster.Application/AutoMaster.Application.csproj", "../AutoMaster.Application/"]
COPY ["../AutoMaster.Infrastructure/AutoMaster.Infrastructure.csproj", "../AutoMaster.Infrastructure/"]
COPY ["../AutoMaster.Domain/AutoMaster.Domain.csproj", "../AutoMaster.Domain/"]
RUN dotnet restore "AutoMaster.Api.csproj"
COPY . .
RUN dotnet publish "AutoMaster.Api.csproj" -c Release -o /app/publish

FROM mcr.microsoft.com/dotnet/aspnet:10.0 AS runtime
WORKDIR /app
COPY --from=build /app/publish .
ENTRYPOINT ["dotnet", "AutoMaster.Api.dll"]
